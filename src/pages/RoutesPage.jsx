import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'

// UI -> giao diện người dùng
// UX -> trải nghiệm của người dùng

/**
    SPA và Router
        Single page aplication
        - Chỉ có 1 file HTML
        - Javascript thay đổi UI không reload trang
        - State được dữ nguyên trạng thái navigate
        - Nhanh hơn, UX mượt hơn.
        - React, Vue, Angular,....
    MPA:
        Mutil-page aplication
        - Mỗi URL -> server trar về HTML mới
        - Trang tải lại hoàn toàn khi navigate
        - State bị mất đi khi chuyên trang
        - Chậm hơn, UX kém hơn
        - PHP, Django, Rails, Nodejs ....

    Client side rendering
    Server side rendering
 */

/**
    Vấn đề của SPA -> không có router
    - URL khong thay đôi khi navigate -> không thể bookmark, share link, back/forward trình duyệt
    - F5 reload -> trang chủ -> mất vị trí hiện tại
    - SEO kém -> không thấy những trang khác
    - Không có lịch sử diều hướng -> nút Back trình duyệt không hoạt động

    react-router-dom
 */

export default function RoutesPage() {
    const navigate = useNavigate()

    const handleNavigate = () => {
        // navigate('/about', {
        //     replace: true
        // })
        navigate(-1) // tương ứng với nút back
        navigate(1) // tương ứng với nút forward
        navigate(-2) // lùi về 2 trang
    }

    return <div>
        <h2>Home Page</h2>
        <Link to="/about">About Page</Link>

        <button onClick={handleNavigate}>Click</button>
    </div>
}
