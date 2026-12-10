import type {TextareaHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { ErrorMessage, Label, Group } from "../group/Group.tsx";
import Textarea from "./Textarea.tsx";

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string; // ? 있을 수도 없을 수도: 이게 ~있다면
    errorMessage?: string;
    id?: string;
    registerObj?: UseFormRegisterReturn;
}

function TextareaGroup({ label, errorMessage, registerObj, id, ...x }: Props) {
    return (
        <Group>
            {label && <Label htmlFor={id}>{label}</Label>}{" "}
            {/* 논리곱 = and | 라벨이 있다면 라벨의 입력창과 문구 출력케함*/}
            <Textarea id={id} $errorMessage={errorMessage} {...registerObj} {...x} />
            {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>} {/* 논리곱22 */}
        </Group>
    );
}

export default TextareaGroup;
