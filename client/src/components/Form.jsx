function Form({ children, onSubmit, isSubmitting, submitLabel, error, className }) {
    return (
        <form onSubmit={onSubmit} className={className}>
            {children}
            {error && <p>{error}</p>}
            <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : submitLabel ?? "Submit"}</button>
        </form>
    )

}

export default Form;