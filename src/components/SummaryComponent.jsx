function SummaryComponent({summaryIcon, summaryCategory, summaryScore}){
     const category = summaryCategory.toLowerCase();
    return(
        <section className={`summary-component ${category}-bg`}>
            <div className={`summary-component-inner-container`}>
                <div className="summary-component-left-part">
                  <img src={summaryIcon} alt="" className="summary-image"/>
                   <p className={`summary-category ${category}-text`}>
                        {summaryCategory}
                    </p>
                </div>
                

                <div className="summary-component-left-part">
                 <p><span className="score-text">{summaryScore}</span>
                 <span className="score-max-text"> / 100</span></p>
                </div>

            </div>
        </section>
    )
}