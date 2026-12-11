function Sample(props){


    return(
        <>
            <div className="company-card">
            <div className="company-card-header">
                <h2>{props.data.CompanyName || "Company Name"}</h2>
                <p>{props.data.CompanySolagan || "Company Slogan"}</p>
            </div>

            <div className="company-card-body">
                <p>Name: {props.data.username}</p>
                <p>Position: {props.data.Position}</p>
                <p>Mobile: {props.data.Mobile}</p>
                <p>Email: {props.data.Email}</p>
                <p>Website: {props.data.Website}</p>
                <p>Address: {props.data.Address}</p>
            </div>

            <div className="company-card-footer"></div>
            </div>

        </>
    )
}
export default Sample;