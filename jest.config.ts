import type {Config} from '@jest/types';

const config : Config.InitialOptions ={
    preset:'ts-jest',
    testEnvironment:'node',
    roots:['<rootDir>'],
    testMatch:['**/*.test.ts'],
    verbose:true,
    collectCoverage:true,
    coveragePathIgnorePatterns:[
 "/node_modules/",
    "src/model/.*\\.model\\.ts$",  
    "src/util/logger\\.ts$",       
    "src/config/.*\\.ts$",  
      "src/example\\.ts$",           
    ],
    collectCoverageFrom:['src/**/*.ts'],
    coverageDirectory:'coverage',
    coverageThreshold:{
        global:{
            functions: 85,
            statements:75
        }
    }

}
export default config;