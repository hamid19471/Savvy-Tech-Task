import { useForm } from "react-hook-form";
import { formValidation, type FormValidationType } from "./form-validation";
import { zodResolver } from "@hookform/resolvers/zod";
import type { FC } from "react";
import type { FormTypeProps } from "./form-props.types";

export const AddEditListItemForm: FC<FormTypeProps> = ({
  initialValues,
  onSubmit,
  onClose,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValidationType>({
    resolver: zodResolver(formValidation),
    defaultValues: initialValues || {
      title: "",
      subtitle: "",
    },
  });

  const onSubmitHandler = (data: FormValidationType) => {
    onSubmit(data);
    reset();
    onClose?.(); // close modal if provided
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmitHandler)}
      className="flex flex-col gap-3 bg-white p-4 rounded-lg shadow-md w-full max-w-md"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          type="text"
          {...register("title")}
          className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-400 outline-none"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Subtitle
        </label>
        <input
          type="text"
          {...register("subtitle")}
          className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-400 outline-none"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
      >
        {initialValues ? "Update" : "Add"}
      </button>
    </form>
  );
};
