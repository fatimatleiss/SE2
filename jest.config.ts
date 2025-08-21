import type {Config} from '@jest/types';

const config : Config.InitialOptions ={
    preset:'ts-jest',
    testEnvironment:'node',
    roots:['<rootDir>'],
    testMatch:['**/*.test.ts'],
    verbose:true,
    collectCoverage:true,
    collectCoverageFrom:['src/**/*.ts'],
    coverageDirectory:'coverage'

}
export default config;