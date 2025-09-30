interface SearchBarProp {
  placeholder?: string;
  textbutton: string;
}

export const SearchBar = ({
  placeholder = "Buscar",
  textbutton,
}: SearchBarProp) => {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={placeholder}
        style={{ borderRadius: 20 }}
      />
      <button style={{ borderRadius: 20, backgroundColor: "blue" }}>
        {textbutton}
      </button>
    </div>
  );
};
