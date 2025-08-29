if (process.env.NODE_ENV === 'production') {
    module.exports = require('./prod')
} else {
    module.exports = require('./dev')
}
//mongodb+srv://oliveraprod:oqi123@cluster0.ixyvxdm.mongodb.net/emaily_prod?retryWrites=true&w=majority&appName=Cluster0