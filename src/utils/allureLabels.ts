import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

export { Severity };

export async function allureLabels(labels: {
    epic: string;
    feature: string;
    story: string;
    severity: Severity;
}): Promise<void> {
    await allure.epic(labels.epic);
    await allure.feature(labels.feature);
    await allure.story(labels.story);
    await allure.severity(labels.severity);
}