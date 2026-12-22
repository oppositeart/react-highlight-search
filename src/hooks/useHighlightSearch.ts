import { useContext } from "react";

import { NavigationContext, NavigationValue } from "../components/context";

// Search results and navigation of the closest HighlightSearchProvider
export const useHighlightSearch = (): NavigationValue => {
    const value = useContext(NavigationContext);

    if (!value) {
        throw new Error(
            "useHighlightSearch must be used inside a HighlightSearchProvider",
        );
    }

    return value;
};
