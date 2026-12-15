import {Page}  from "@playwright/test";
import {Header} from "../../components/Header";
import {Footer} from "../../components/Footer";

export class BasePage {
    readonly header: Header;
    readonly footer: Footer;

    constructor(readonly page: Page) {
        this.header = new Header(page);
        this.footer = new Footer(page);
    };
}