export default async function Read(props) {
    const { id } = await props.params
    return (
        <>
            <h2>Read</h2>
            parameters : {id}
        </>
    )
}