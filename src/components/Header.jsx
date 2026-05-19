import React from 'react'
import PropTypes from 'prop-types'

export default function Header({ pagename }) {
    return (
        <div>
            <h1>Logo</h1>
            <p>{pagename}</p>
        </div>
    )
}

Header.propTypes = {
    pagename: PropTypes.string.isRequired
}
