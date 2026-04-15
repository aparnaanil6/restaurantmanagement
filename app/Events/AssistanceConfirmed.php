<?php

namespace App\Events;

use App\Models\Table;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class AssistanceConfirmed implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public Table $table
    ) {}

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel('table.' . $this->table->table_number),
        ];
    }

    public function broadcastAs(): string
    {
        return 'assistance.confirmed';
    }

    public function broadcastWith(): array
    {
        return [
            'table_number' => $this->table->table_number,
            'status' => 'none', // Reset to none after confirmation
        ];
    }
}
