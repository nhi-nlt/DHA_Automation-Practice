import { Page, Locator } from "@playwright/test";
export class HorizontalSliderPage {
  readonly slider: Locator;
  readonly rangeValue: Locator;

  constructor(private page: Page) {
    this.slider = page.locator('input[type="range"]');
    this.rangeValue = page.locator("#range");
  }
  async navigateToHorizontalSliderPage() {
    await this.page.goto(
      "https://the-internet.herokuapp.com/horizontal_slider",
    );
  }
  async getCurrentValue(): Promise<number> {
    const text = await this.rangeValue.innerText();
    return parseFloat(text);
  }

  async moveSliderToValue(targetValue: number) {
    // focus, not click: a click would move the slider to the click point
    await this.slider.focus();

    // max 20 presses: the slider goes 0 → 5 in steps of 0.5,
    // so a wrong target fails the test instead of hanging it
    for (
      let i = 0;
      i < 20 && (await this.getCurrentValue()) < targetValue;
      i++
    ) {
      await this.slider.press("ArrowRight");
    }
  }
}
