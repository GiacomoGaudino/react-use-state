export default function AppButton({ languages, selectedLanguage, onSelect }) {


    return (
        <ul>
            {languages.map(language => {
                const isSelected = selectedLanguage && selectedLanguage.id === language.id;

                return (
                    <li key={language.id}>
                        <button
                            onClick={() => onSelect(language)}
                            className={isSelected && ' btn-selected'}>{language.title}
                        </button>
                    </li>
                );
            })}
        </ul>
    )
}

