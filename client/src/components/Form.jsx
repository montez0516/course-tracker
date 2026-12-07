function Form({ children, onSubmit }) {
    return (
        <form action="" onSubmit={onSubmit}>
            {children}
            <button type="submit">Submit</button>
        </form>
    )

}

export default Form;