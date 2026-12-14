import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/buttons/Button";
import { DialogActions } from "@/components/dialog/DialogActions";
import { DialogDescription } from "@/components/dialog/DialogDescription";
import { DialogHeading } from "@/components/dialog/DialogHeading";
import { HelpText } from "@/components/typography/HelpText";
import { Input } from "@/components/inputs/Input";
import { Label } from "@/components/typography/Label";
import { CLOUD_MANAGEMENT_URL } from "@/hooks/useManagementUrl";
import { cn } from "@/lib/cn.ts";
import { isMacOS } from "@/lib/platform.ts";

type WelcomeStepManagementProps = {
    onContinue: (url: string, setupKey?: string) => Promise<void>;
};

export function WelcomeStepManagement({
    onContinue,
}: Readonly<WelcomeStepManagementProps>) {
    const { t } = useTranslation();
    const [setupKey, setSetupKey] = useState("");

    const handleContinue = useCallback(async () => {
        try {
            await onContinue(CLOUD_MANAGEMENT_URL, setupKey.trim() || undefined);
        } catch (e) {
            console.error("save management url:", e);
        }
    }, [onContinue, setupKey]);

    return (
        <>
            <div className={cn("flex flex-col items-center gap-1", isMacOS() && "mt-4")}>
                <DialogHeading id={"nb-welcome-management-title"} align={"left"}>
                    {t("welcome.management.title")}
                </DialogHeading>
                <DialogDescription align={"left"}>
                    {t("welcome.management.description")}
                </DialogDescription>
            </div>

            <div className={"wails-no-draggable w-full text-left"}>
                <div className={"mb-1 pl-1"}>
                    <Label className={"mb-0.5"}>{t("profile.dialog.setupKeyLabel")}</Label>
                    <HelpText margin={false}>{t("profile.dialog.setupKeyHelp")}</HelpText>
                </div>
                <Input
                    placeholder={t("profile.dialog.setupKeyPlaceholder")}
                    value={setupKey}
                    onChange={(e) => setSetupKey(e.target.value)}
                    spellCheck={false}
                    autoComplete={"off"}
                    autoCorrect={"off"}
                    autoCapitalize={"off"}
                />
            </div>

            <DialogActions>
                <Button
                    variant={"primary"}
                    size={"md"}
                    className={"w-full"}
                    onClick={handleContinue}
                >
                    {t("welcome.continue")}
                </Button>
            </DialogActions>
        </>
    );
}
