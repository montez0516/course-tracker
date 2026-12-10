import { useState } from "react";

function useForm(initialValues, onSubmit) {

    const [values, setValues] = useState(initialValues);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");


    const handleOnChange = (e, key = "") => {
        const { name, type } = e.target;
        key = key || name;

        if (!key)
            return;

        const value = type === "checkbox" ? e.target.checked : e.target.value;

        setValues((prev) => ({ ...prev, [key]: value }));
    }

    const reset = () => {
        setValues(initialValues);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting)
            return;

        setError("");
        setIsSubmitting(true);

        try {
            await onSubmit(values);
        }
        catch (e) {
            setError(e.response?.data?.message || e?.message || "Failed to handle form submit");
        }
        finally {
            setIsSubmitting(false);
        }

    }
    return { values, isSubmitting, error, handleOnChange, handleSubmit, reset };
}

export default useForm;