import { FastifyReply, FastifyRequest } from 'fastify'

export function checkSessionIdExists(
  request: FastifyRequest,
  reply: FastifyReply,
  done: (err?: Error) => void,
) {
  const sessionId = request.cookies.sessionId

  if (!sessionId) {
    reply.status(401).send({ message: 'Unauthorized' })
    return done()
  }
  done()
}
