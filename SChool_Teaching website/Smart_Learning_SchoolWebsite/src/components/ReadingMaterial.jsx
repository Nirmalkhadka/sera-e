function ReadingMaterial({ title, text }) {
  return (
    <>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <p className="mb-6 whitespace-pre-line">{text}</p>
    </>
  );
}

export default ReadingMaterial;