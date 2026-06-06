import React, { useEffect, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component';
import NewsItem from '../components/NewsItem'
import { useSearchParams } from 'react-router-dom'

function HomePage() {
    let [page,setPage]=useState(1)
    let [articles, setArticles] = useState([])
    let [totalResults, setTotalResults] = useState(0)

    let [q, setQ] = useState("all")
    let [language, setLanguage] = useState("hi")
    let [searchParames] = useSearchParams()

    async function getApiData(q, language) {
        {
            let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&sortBy=publishedAt&language=${language}&page=1&pageSize=24&apiKey=6781d99c8e9b4e98a1c4ca96b2d00850`)
            response = await response.json()
            if (response.status == "ok") {
                setArticles(response.articles)
                setTotalResults(response.totalResults)
            }

        }
    }

    let fetchData = async () => {
        setPage(page+1)
        let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&sortBy=publishedAt&language=${language}&page=${page}&pageSize=24&apiKey=6781d99c8e9b4e98a1c4ca96b2d00850`)
        response = await response.json()
        if (response.status == "ok") {
            setArticles(articles.concat(response.articles))
            
        }

    }

    useEffect(() => {
        (() => {
            let q = searchParames?.get("q") ?? "all"
            let language = searchParames?.get("language") ?? "hi"
            setQ(q)
            setLanguage(language)
            getApiData(q, language)
        })()
    }, [searchParames])


    return (
        <>
            <div className="container-fluid my-3">
                <h5 className='text-center text-capitalize'>{q} News articles</h5>
                <InfiniteScroll
                    dataLength={articles.length} //This is important field to render the next data
                    next={fetchData}
                    hasMore={articles.length < totalResults}
                    loader={<h4>Loading...</h4>}

                >
                    

                    <div className="row">
                        {
                            articles.map((item, index) => {
                                return <NewsItem key={index}
                                    source={item.source.name}
                                    title={item.title}
                                    description={item.description}
                                    url={item.url}
                                    pic={item.urlToImage}
                                    date={item.publishedAt}

                                />
                            })
                        }
                    </div>
                </InfiniteScroll>
            </div>
        </>
    )
}

export default HomePage