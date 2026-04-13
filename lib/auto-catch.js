module.exports = function autoCatch(api) {
  const wrapped = {}

  Object.keys(api).forEach(key => {
    wrapped[key] = function(req, res, next) {
      Promise.resolve(api[key](req, res, next)).catch(next)
    }
  })

  return wrapped
}