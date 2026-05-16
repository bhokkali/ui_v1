import React from 'react'
import Dashboard from '../components/Dashboard/Dashboard'

export class DashboardContainer extends React.Component {

    render() {
        const { authInfo, subadminInfo } = this.props
        return (
            <React.Fragment>
                <Dashboard authInfo={authInfo.data} subadminInfo={subadminInfo} />
            </React.Fragment>
        )
    }
}

export default DashboardContainer;