import { redirect } from 'next/navigation';
import { startNewChat } from '@/features/home/actions/start_new_chat';

const page = async() => {
  const conversationId = await startNewChat();

  redirect(`/c/${conversationId}`)
}

export default page