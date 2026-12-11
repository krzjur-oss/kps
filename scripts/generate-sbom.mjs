import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const rootDir = process.cwd();
const outArgIndex = process.argv.indexOf('--out');
const outputFile =
  outArgIndex !== -1 && process.argv[outArgIndex + 1]
    ? path.resolve(rootDir, process.argv[outArgIndex + 1])
    : path.resolve(rootDir, 'sbom.cdx.json');

const pkg = JSON.parse(readFileSync(path.resolve(rootDir, 'package.json'), 'utf8'));
const lock = JSON.parse(readFileSync(path.resolve(rootDir, 'package-lock.json'), 'utf8'));

function toPurl(name, version) {
  if (name.startsWith('@')) {
    const [scope, pkgName] = name.split('/');
    return `pkg:npm/${encodeURIComponent(scope)}/${pkgName}@${version}`;
  }
  return `pkg:npm/${name}@${version}`;
}

function integrityToCycloneDxHashes(integrity) {
  if (typeof integrity !== 'string') return undefined;
  const match = integrity.match(/^(sha512|sha384|sha256|sha1)-(.+)$/i);
  if (!match) return undefined;
  const algMap = {
    sha512: 'SHA-512',
    sha384: 'SHA-384',
    sha256: 'SHA-256',
    sha1: 'SHA-1',
  };
  const alg = algMap[match[1].toLowerCase()];
  if (!alg) return undefined;
  const hex = Buffer.from(match[2], 'base64').toString('hex');
  return [{ alg, content: hex }];
}

function readNodeModuleLicense(pkgPath) {
  const metaPath = path.resolve(rootDir, pkgPath, 'package.json');
  if (!existsSync(metaPath)) return null;
  try {
    const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
    if (typeof meta.license === 'string') return meta.license;
    if (meta.license && typeof meta.license.type === 'string') return meta.license.type;
  } catch {
    return null;
  }
  return null;
}

const components = [];
const rootDependencies = [];

for (const [pkgPath, entry] of Object.entries(lock.packages || {})) {
  if (pkgPath === '') continue;
  const parts = pkgPath.split('node_modules/');
  const name = parts[parts.length - 1];
  const version = entry.version || '0.0.0';
  const purl = toPurl(name, version);
  const rawLicense = entry.license || readNodeModuleLicense(pkgPath);

  const component = {
    type: 'library',
    'bom-ref': purl,
    name,
    version,
    scope: entry.dev ? 'optional' : 'required',
    purl,
  };

  if (typeof rawLicense === 'string' && rawLicense.trim()) {
    const lic = rawLicense.trim();
    const isComplexExpr = /\s+(OR|AND)\s+|\(|\)/i.test(lic);
    component.licenses = isComplexExpr
      ? [{ expression: lic }]
      : [{ license: { id: lic } }];
  }

  const hashes = integrityToCycloneDxHashes(entry.integrity);
  if (hashes) {
    component.hashes = hashes;
  }

  if (typeof entry.resolved === 'string' && entry.resolved) {
    component.externalReferences = [{ type: 'distribution', url: entry.resolved }];
  }

  components.push(component);
}

components.sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version));

const directDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
for (const depName of Object.keys(directDeps).sort()) {
  const directPath = `node_modules/${depName}`;
  const entry = lock.packages?.[directPath];
  if (entry?.version) {
    rootDependencies.push(toPurl(depName, entry.version));
  }
}

const rootPurl = `pkg:npm/${pkg.name}@${pkg.version}`;
const sbom = {
  $schema: 'http://cyclonedx.org/schema/bom-1.5.schema.json',
  bomFormat: 'CycloneDX',
  specVersion: '1.5',
  serialNumber: `urn:uuid:${randomUUID()}`,
  version: 1,
  metadata: {
    timestamp: new Date().toISOString(),
    tools: {
      components: [
        {
          type: 'application',
          name: 'krainy-pisma-sbom-generator',
          version: '1.0.0',
        },
      ],
    },
    component: {
      type: 'application',
      'bom-ref': rootPurl,
      name: pkg.name,
      version: pkg.version,
      description: 'Krainy Pisma Świętego — statyczna aplikacja SPA/PWA',
    },
  },
  components,
  dependencies: [
    {
      ref: rootPurl,
      dependsOn: rootDependencies,
    },
  ],
};

writeFileSync(outputFile, JSON.stringify(sbom, null, 2) + '\n', 'utf8');
console.log(`Wygenerowano SBOM CycloneDX (${components.length} komponentów): ${path.relative(rootDir, outputFile)}`);
