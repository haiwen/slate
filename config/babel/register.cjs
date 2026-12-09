const Module = require('module')

const SLATE_PACKAGES = [
  'slate',
  'slate-dom',
  'slate-history',
  'slate-hyperscript',
  'slate-react',
]

const originalResolveFilename = Module._resolveFilename
Module._resolveFilename = function (request, parent, isMain, options) {
  let mapped = request
  for (const pkg of SLATE_PACKAGES) {
    if (request === pkg || request.startsWith(`${pkg}/`)) {
      mapped = `@seafile/${request}`
      break
    }
  }
  return originalResolveFilename.call(this, mapped, parent, isMain, options)
}

require('@babel/register')({
  extensions: ['.js', '.jsx', '.ts', '.tsx'],
  inputSourceMap: true,
  presets: [
    '@babel/preset-typescript',
    ['@babel/preset-env', { targets: { node: 'current' } }],
    '@babel/preset-react',
  ],
})
