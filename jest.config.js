const { createRequire } = require('module')

const slateRequire = createRequire(require.resolve('@seafile/slate'))
const slugidRequire = createRequire(slateRequire.resolve('slugid'))

const config = {
  testMatch: ['<rootDir>/packages/slate-react/test/**/*.{js,ts,tsx,jsx}'],
  preset: 'ts-jest',
  transform: {
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        tsconfig: '<rootDir>/config/typescript/tsconfig.jest.json',
      },
    ],
  },
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '^slate$': '@seafile/slate',
    '^slate/(.*)$': '@seafile/slate/$1',
    '^slate-dom$': '@seafile/slate-dom',
    '^slate-dom/(.*)$': '@seafile/slate-dom/$1',
    '^slate-history$': '@seafile/slate-history',
    '^slate-hyperscript$': '@seafile/slate-hyperscript',
    '^slate-react$': '@seafile/slate-react',
    '^uuid$': slugidRequire.resolve('uuid'),
  },
  collectCoverage: true,
  collectCoverageFrom: ['./packages/slate-react/src/chunking/*'],
  coverageThreshold: {
    './packages/slate-react/src/chunking/*': {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100,
    },
  },
}

module.exports = config
