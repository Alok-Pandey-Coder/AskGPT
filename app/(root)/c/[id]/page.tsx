import { loadChatMessages } from '@/features/ai/actions/chat_store';
import { getConversation } from '@/features/conversation/actions/conversation-action';
import { ConversationView } from '@/features/conversation/components/conversation-view';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

type ConversationPageProps = {
  params: Promise<{ id: string }>;
};

async function ConversationLoader({ params }: ConversationPageProps) {
  const { id } = await params;

  try {
    await getConversation(id);
  } catch {
    notFound();
  }

  const initialMessages = await loadChatMessages(id);
  return (
    <ConversationView
      key={id}
      conversationId={id}
      initialMessages={initialMessages}
    />
  );
}

const page = ({ params }: ConversationPageProps) => {
  return (
    <Suspense fallback={<div className="flex h-full min-h-0 flex-1 flex-col" />}>
      <ConversationLoader params={params} />
    </Suspense>
  );
};

export default page;