#!/usr/bin/env bash
# Build the site and publish dist/ to the S3 bucket behind adamgibbons.com.
#
# Required (export them, or put them in .env.deploy, which is gitignored):
#   S3_BUCKET                    bucket that CloudFront serves the site from
#   CLOUDFRONT_DISTRIBUTION_ID   distribution in front of that bucket
# Optional:
#   AWS_PROFILE                  AWS CLI profile with access to both
#   DRY_RUN=1                    list what would change; upload nothing
set -euo pipefail

cd "$(dirname "$0")/.."

if [[ -f .env.deploy ]]; then
  set -a
  # shellcheck source=/dev/null
  source .env.deploy
  set +a
fi

: "${S3_BUCKET:?Set S3_BUCKET (see scripts/deploy.sh)}"
: "${CLOUDFRONT_DISTRIBUTION_ID:?Set CLOUDFRONT_DISTRIBUTION_ID (see scripts/deploy.sh)}"

dryrun=""
if [[ "${DRY_RUN:-}" == "1" ]]; then
  dryrun="--dryrun"
fi

npm run build

# Fingerprinted assets never change in place: cache them for a year. Upload
# them first so new HTML never points at a file that isn't there yet. Old ones
# are kept so pages already open in browsers keep working.
if [[ -d dist/_astro ]]; then
  aws s3 sync dist/_astro "s3://$S3_BUCKET/_astro" ${dryrun:+"$dryrun"} \
    --cache-control "public, max-age=31536000, immutable"
fi

# Everything else (HTML, favicon, ...) revalidates on every request so a deploy
# shows up right away. --delete removes objects no longer in dist/.
aws s3 sync dist "s3://$S3_BUCKET" ${dryrun:+"$dryrun"} --delete --exclude "_astro/*" \
  --cache-control "public, max-age=0, must-revalidate"

if [[ -z "$dryrun" ]]; then
  aws cloudfront create-invalidation \
    --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" \
    --paths "/*" \
    --query 'Invalidation.Id' --output text
fi
