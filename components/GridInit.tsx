const GridInit = ()  => {
    for (let i = 0; i < 9; i++ ) {
        if (i % 3 === 0 ) {
            return (
                <div style={{backgroundColor: 'rgba(126,0,126, 1)',
                    width: 100,
                    height: 100,
                }}></div>
            )
        }
    }
}

export default GridInit