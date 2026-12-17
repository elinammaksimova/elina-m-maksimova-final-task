// Jenkins pipeline for the Playwright + Cucumber (playwright-bdd) suite.
//
// Tests run inside Microsoft's Playwright Docker image, so the Jenkins agent only needs Docker:
// no Node.js or browsers have to be installed on it.
// Keep this version equal to @playwright/test in package-lock.json.
def PLAYWRIGHT_VERSION = '1.66.0'

pipeline {
    agent any

    parameters {
        string(
            name: 'TAGS',
            defaultValue: '',
            description: 'Run only scenarios with these tags, e.g. @TC-SHOP-003 or @epic:API. A regex such as "@TC-SHOP-00(1|3)" also works. Leave empty to run everything.'
        )
    }

    options {
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '20'))
        disableConcurrentBuilds()
    }

    // Uncomment to run the suite every night between 02:00 and 02:59 as well as on demand.
    // triggers {
    //     cron('H 2 * * *')
    // }

    stages {
        stage('Test') {
            agent {
                docker {
                    image "mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble"
                    args '--ipc=host'      // recommended by Playwright so Chromium does not run out of shared memory
                    reuseNode true         // same workspace as the rest of the pipeline, so reports are visible afterwards
                }
            }
            environment {
                CI = 'true'                                   // playwright.config.ts: 1 worker, 2 retries, longer timeouts
                npm_config_cache = "${WORKSPACE}/.npm"        // the container user has no writable home directory
            }
            steps {
                sh 'rm -rf allure-results playwright-report junit-results'
                sh 'npm ci'
                sh 'npx bddgen'
                script {
                    def grep = params.TAGS?.trim() ? "--grep \"${params.TAGS.trim()}\"" : ''
                    // A failing test should mark the build UNSTABLE (yellow), not stop the pipeline,
                    // so the reports below are still published.
                    def exitCode = sh(script: "npx playwright test --project=automation-exercise ${grep}", returnStatus: true)
                    if (exitCode != 0) {
                        unstable("Playwright exited with code ${exitCode}")
                    }
                }
            }
        }
    }

    // Runs on the Jenkins agent itself (not in the container), where the Allure plugin can use Java.
    post {
        always {
            junit testResults: 'junit-results/results.xml', allowEmptyResults: true

            allure includeProperties: false, results: [[path: 'allure-results']]

            publishHTML(target: [
                reportName           : 'Playwright Report',
                reportDir            : 'playwright-report',
                reportFiles          : 'index.html',
                keepAll              : true,
                alwaysLinkToLastBuild: true,
                allowMissing         : true,
            ])

            archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
        }
    }
}
