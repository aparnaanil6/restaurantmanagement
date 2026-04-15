<?php

namespace App\Events;

use App\Models\Table;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class AssistanceRequested implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public Table $table
    ) {}

    public function broadcastOn(): array
    {
        return [
            new Channel('admin.assistance'),
        ];
    }

    public function broadcastAs(): string
    {
        return 'assistance.requested';
    }

    public function broadcastWith(): array
    {
        return [
            'id' => $this->table->id,
            'table_number' => $this->table->table_number,
            'assistance_requested_at' => $this->table->assistance_requested_at 
                ? (\Illuminate\Support\Carbon::parse($this->table->assistance_requested_at))->toISOString() 
                : null,
            'status' => $this->table->assistance_status,
        ];
    }
}
