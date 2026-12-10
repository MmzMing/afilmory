import { fileURLToPath } from 'node:url'

import { defineBuilderConfig } from '@afilmory/builder'
import { config as loadEnv } from 'dotenv'

loadEnv({ path: fileURLToPath(new URL('.env', import.meta.url)), quiet: true })

export default defineBuilderConfig(() => ({
  storage: {
    provider: 's3',
    bucket: process.env.S3_BUCKET_NAME!,
    region: 'auto',
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
    customDomain: process.env.S3_CUSTOM_DOMAIN,
    prefix: '',
    maxFileLimit: 2000,
    keepAlive: true,
    maxSockets: 32,
    downloadConcurrency: 8,
  },
  system: {
    processing: {
      defaultConcurrency: 2,
      enableLivePhotoDetection: true,
    },
    observability: {
      showProgress: true,
      showDetailedStats: true,
      performance: {
        worker: {
          workerCount: 2,
          workerConcurrency: 1,
          timeout: 120_000,
          useClusterMode: false,
        },
      },
    },
  },
}))
