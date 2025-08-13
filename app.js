const express = require('express')
const app = express()
const cors = require('cors') //导入
app.use(cors()) //全局挂在
app.use(express.json());       // 解析 JSON
app.use(express.urlencoded({ extended: false }));  // 解析表单数据
app.listen(3007, () => {
	console.log('http://127.0.0.1:3007')
})