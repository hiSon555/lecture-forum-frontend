import type { ReactNode } from "react";
import styled, { css } from "styled-components";

type BadgeColor = "primary" | "secondary" | "success" | "warning" | "info" | "error" | "default";

type Props = {
    color?: BadgeColor;
    children: ReactNode;
};

function Badge({ color, children }: Props) {
    return <StyledBadge $color={color}>{children}</StyledBadge>;
}

export default Badge;

const StyledBadge = styled.span<{ $color?: BadgeColor }>`
    display: inline-block;
    justify-content: center;
    align-items: center;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
    line-height: 1;

    ${props => {
        switch (props.$color) {
            case "primary":
                return css`
                    background-color: ${props.theme.color.primary}20;
                    color: ${props.theme.color.primary};
                `;
            case "secondary":
                return css`
                    background-color: ${props.theme.color.secondary}20;
                    color: ${props.theme.color.secondary};
                `;
            case "success":
                return css`
                    background-color: ${props.theme.color.success}20;
                    color: ${props.theme.color.success};
                `;
            case "warning":
                return css`
                    background-color: ${props.theme.color.warning}20;
                    color: ${props.theme.color.warning};
                `;
            case "info":
                return css`
                    background-color: ${props.theme.color.info}20;
                    color: ${props.theme.color.info};
                `;
            case "error":
                return css`
                    background-color: ${props.theme.color.error}20;
                    color: ${props.theme.color.error};
                `;
            case "default":
                return css`
                    background-color: ${props.theme.color.divider}20;
                    color: ${props.theme.color.divider};
                `;
        }
    }}
`;
