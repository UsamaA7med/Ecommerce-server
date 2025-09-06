class GenerateError extends Error {
  constructor(message: string, public statusCode: number, public status: string) {
    super(message)
    this.message = message
    this.statusCode = statusCode
    this.status = status
  }
}

export default GenerateError
