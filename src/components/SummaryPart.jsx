function SummaryPart({summaryData, error}){
    return(
        <section className="summary-part">
            <div className="summary-part-inner-container">
                <h2>Summary</h2>

                   {error ? (
                    <p className="error-message" role="alert">
                        {error}
                    </p>
                ) : (
                    summaryData.map(item => (
                        <SummaryComponent
                            key={item.category}
                            summaryIcon={item.icon}
                            summaryCategory={item.category}
                            summaryScore={item.score}
                        />
                    ))
                )}

                <button className="continue-button">
                    Continue
                </button> 
            </div>
        </section>
    )
}