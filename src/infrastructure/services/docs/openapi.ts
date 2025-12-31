import path from 'node:path'
import fs from 'node:fs'
import YAML from 'yaml'

const file = fs.readFileSync(
  path.resolve(__dirname, 'openapi.yaml'),
  'utf8'
)

export const openapiDocument = YAML.parse(file)