import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(Message)
    private messageRepository: Repository<Message>,
  ) {}

  async createMessage(content: string, userId: number, room: string): Promise<Message> {
    const message = this.messageRepository.create({
      content,
      user: { id: userId } as any,
      room,
    });
    return this.messageRepository.save(message);
  }

  async getMessages(room: string): Promise<Message[]> {
    return this.messageRepository.find({
      where: { room },
      order: { createdAt: 'ASC' },
      relations: ['user'],
    });
  }
}
