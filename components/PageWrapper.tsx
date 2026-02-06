import React, { ReactElement } from "react";
import { sharedStyles } from "./styles/styles";
import { ThemedView } from "./ThemedView";

interface Props{
    children: ReactElement | ReactElement[]
}

const {container, defaultPadding} = sharedStyles;

const PageWrapper = ({children}: Props) => {
    return <ThemedView style={[container, defaultPadding]}>{children}</ThemedView>
}

export default React.memo(PageWrapper);