// 此时间为每天的早上6点30，*为匹配任意一个
// 格式为 秒 分 时 日 月 年(node-schedule)，按进程本地时间执行
// 服务器默认是 UTC，请用 TZ=Asia/Shanghai 启动，否则会按 UTC 的 06:30 触发
const cornTime = '0 30 6 * * *'
export default cornTime
