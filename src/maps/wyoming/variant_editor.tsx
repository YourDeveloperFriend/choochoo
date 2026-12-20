import { useCallback } from "react";
import { CheckboxProps, FormCheckbox } from "semantic-ui-react";
import { WyomingVariantConfig } from "./variant_config";
import { VariantConfigProps } from "../view_settings";

export function WyomingVariantEditor({
  config: untypedConfig,
  setConfig,
  isPending,
  errors,
}: VariantConfigProps) {
  const config = untypedConfig as WyomingVariantConfig;

  const setConfigInternal = useCallback(
    (event: React.FormEvent<HTMLInputElement>, data: CheckboxProps) => {
      setConfig({ ...config, equality: !!data.checked });
    },
    [setConfig, config],
  );

  return (
    <FormCheckbox
      toggle
      label="Equality variant"
      checked={!!config.equality}
      disabled={isPending}
      onChange={setConfigInternal}
      error={errors?.["variant.equality"]}
    />
  );
}
