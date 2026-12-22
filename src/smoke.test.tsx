import React from "react";
import { render } from "@testing-library/react";
import { expect, test } from "vitest";

import { HighlightSearchWrapper } from "./components";

test("2.x wrapper highlights a match", () => {
    const { container } = render(
        <HighlightSearchWrapper renderer="span" searchString="b">
            <p>abc</p>
        </HighlightSearchWrapper>,
    );
    const spans = container.querySelectorAll(".hlsearch-span-el");
    expect(spans).toHaveLength(1);
    expect(spans[0].textContent).toBe("b");
});
