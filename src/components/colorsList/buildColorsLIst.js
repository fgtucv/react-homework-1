export const ColorList = ((data) => {
    return <ul>
        {data.colors.map((color) => <li>
            <h3>{color}</h3>
        </li>
        )}
    </ul>;
});