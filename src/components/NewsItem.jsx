

function NewsItem(props) {
    
    return (
        <div className='col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12'>
            <div className="card">
                <img src={props.pic??"/images/noimage.jpeg"} height={200} className="card-img-top" alt="..."/>
                    <div className="card-body">
                        <h5 className="card-title">{props.title}</h5>
                        
                        <div className='source'>
                            <p>{props.source}</p>
                            <p>{new Date(props.date).toLocaleDateString()}</p>
                        </div>
                        <p className="card-text">{props.description}</p>
                        <a href={props.url} target='_blank' className="btn btn-secondary text-light w-100">Read Full Article</a>
                    </div>
            </div></div>
    )
}

export default NewsItem