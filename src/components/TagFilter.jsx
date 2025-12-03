const ALL_TAGS = ["CP", "A", "W", "H"];

export default function TagFilter({ selectedTags, setSelectedTags }) {

  const toggle = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <div className="tag-filter-box">
      <h3>Tags</h3>

      {ALL_TAGS.map(tag => (
        <div
          key={tag}
          className={
            selectedTags.includes(tag)
              ? "tag-item active-tag"
              : "tag-item"
          }
          onClick={() => toggle(tag)}
        >
          {tag}
        </div>
      ))}
    </div>
  );
}
