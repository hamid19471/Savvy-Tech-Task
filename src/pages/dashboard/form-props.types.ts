import type { FormValidationType } from "./form-validation";

export type FormTypeProps = {
  initialValues?: FormValidationType;
  onSubmit: (data: FormValidationType) => void;
  onClose?: () => void;
};
