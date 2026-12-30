import { MarkdownRenderChild } from "obsidian";
import { mount, unmount } from "svelte";

import type { CookLangSettings } from "./ui/Settings.js";
import { setRecipeLanguage } from "./lang/recipeLanguage.js";
import View from "./ui/View.svelte";

// Shows a recipe written in a ```cooklang code block inside a note
export class CooklangCodeBlock extends MarkdownRenderChild {
    view: Record<string, unknown>;

    constructor(containerEl: HTMLElement, data: string, settings: CookLangSettings) {
        super(containerEl);
        setRecipeLanguage(data, settings);
        this.view = mount(View, { target: containerEl, props: { data, images: {}, settings } });
    }

    onunload(): void {
        unmount(this.view);
    }
}
