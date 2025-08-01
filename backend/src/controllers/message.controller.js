import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export const getUserForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user.id

    const users = await prisma.user.findMany({
      where: { id: { not: loggedInUserId } },
      select: {
        id: true,
        fullName: true,
        email: true,
        profilePict: true,
        createdAt: true,
        updatedAt: true
      }
    })

    res.status(200).json(users)
  } catch (error) {
    console.error("Error in getUsersForSidebar:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
}

export const getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params
    const myId = req.user.id

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: myId, receiverId: userToChatId },
          { senderId: userToChatId, receiverId: myId },
        ]
      },
      orderBy: {
        createdAt: "acs"
      }
    })

    res.status(200).json(messages)
  } catch (error) {
    console.error("Error in getMessages controller:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
}

export const sendMessage = async (req, res) => {

}
