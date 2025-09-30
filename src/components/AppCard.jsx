export default function AppCard({ language }) {

    if (!language) return <p>Seleziona una lingua per vedere i dettagli</p>;


    return (
        <>
            <div className="card">
                <h2>{language.title}</h2>
                <p>{language.description}</p>
            </div>
        </>
    )
}