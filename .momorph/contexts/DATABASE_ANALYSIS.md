# Database Analysis — SAA 2025

## Screen-to-Entity Mapping

| Screen | Route | DB Required | Entities Used |
|--------|-------|-------------|---------------|
| Login | `/login` | No (Supabase Auth only) | `auth.users` (managed by Supabase) |
| Homepage SAA | `/home` | No | None (static content) |
| Awards Info | `/awards` | No | None (static content) |
| Kudos Live Board | `/kudos` | **Yes** | `profiles`, `departments`, `kudos`, `kudo_recipients`, `hashtags`, `kudo_hashtags`, `kudo_likes`, `secret_boxes`, `secret_box_rewards` |

## Entity Mapping

### profiles
- **Source**: Login screen (auto-created on first OAuth), referenced everywhere in Kudos.
- **Purpose**: Extends `auth.users` with display name, avatar URL, department, and role.
- **Key fields**: `id` (UUID, FK to auth.users), `full_name`, `avatar_url`, `department_id`, `role`.

### departments
- **Source**: Kudos Live Board filter dropdown "Phong ban".
- **Purpose**: Lookup table for company departments. Used to filter kudos feed.
- **Key fields**: `id`, `name`, `slug`.

### hashtags
- **Source**: Kudos Live Board filter dropdown "Hashtag" and kudo post tags.
- **Purpose**: Predefined hashtags like #Dedicated, #Inspiring. Displayed on kudo cards and used for filtering.
- **Key fields**: `id`, `name`, `slug`.

### kudos
- **Source**: Kudos Live Board — feed, highlight carousel, spotlight board.
- **Purpose**: The core entity. A kudo is a gratitude message sent from one user to one or more recipients.
- **Key fields**: `id`, `sender_id` (FK profiles), `content`, `category`, `visibility`, `is_highlighted`, `created_at`.

### kudo_recipients
- **Source**: Each kudo card shows one or more recipients.
- **Purpose**: Many-to-many join between `kudos` and `profiles`. A single kudo can thank multiple people.
- **Key fields**: `id`, `kudo_id` (FK kudos), `recipient_id` (FK profiles).

### kudo_hashtags
- **Source**: Hashtag pills shown on each kudo card.
- **Purpose**: Many-to-many join between `kudos` and `hashtags`.
- **Key fields**: `id`, `kudo_id` (FK kudos), `hashtag_id` (FK hashtags).

### kudo_likes
- **Source**: Heart icon on each kudo card. Heart count displayed. Top 5 by hearts = highlight.
- **Purpose**: Tracks which user liked which kudo. One like per user per kudo.
- **Key fields**: `id`, `kudo_id` (FK kudos), `user_id` (FK profiles). Unique on (kudo_id, user_id).

### secret_boxes
- **Source**: Right sidebar "Mo qua" button, stats counters (opened/unopened), "10 SUNNER NHAN QUA MOI NHAT" list.
- **Purpose**: Gamification gift boxes assigned to users. Tracks opened state and reward.
- **Key fields**: `id`, `user_id` (FK profiles), `reward_id` (FK secret_box_rewards), `opened_at` (nullable — null means unopened).

### secret_box_rewards
- **Source**: Secret Box dialog — revealed when user opens a box.
- **Purpose**: Definitions of possible rewards (name, description, image).
- **Key fields**: `id`, `name`, `description`, `image_url`.

## Data Flow

### Kudos Feed (All Kudos section)
```
Client GET /api/kudos?hashtag=X&department=Y&cursor=Z
  → Supabase query: kudos JOIN profiles (sender) JOIN kudo_recipients JOIN profiles (recipient)
    JOIN kudo_hashtags JOIN hashtags
    LEFT JOIN kudo_likes (count)
  → Filter by hashtag.slug and/or profiles.department_id
  → Order by created_at DESC, cursor-based pagination
  → Return: kudo + sender + recipients[] + hashtags[] + like_count
```

### Highlight Carousel
```
Client GET /api/kudos/highlights
  → Supabase query: same as feed but ORDER BY like_count DESC LIMIT 5
  → Or: filter where is_highlighted = true (admin-curated)
```

### Like a Kudo
```
Client POST /api/kudos/:id/like
  → INSERT into kudo_likes (kudo_id, user_id) ON CONFLICT DO NOTHING
  → Or DELETE from kudo_likes WHERE kudo_id = :id AND user_id = auth.uid()
  → Return updated like count
```

### Personal Stats (Right sidebar)
```
Client GET /api/kudos/stats
  → kudo_stats view filtered by auth.uid()
  → Returns: kudos_sent, kudos_received, hearts_received, boxes_opened, boxes_pending
```

### Secret Box
```
Client POST /api/secret-boxes/:id/open
  → UPDATE secret_boxes SET opened_at = NOW() WHERE id = :id AND user_id = auth.uid()
  → Return reward details from secret_box_rewards
```

### Recent Gift Recipients
```
Client GET /api/gifts/recent
  → SELECT profiles.*, secret_boxes.opened_at FROM secret_boxes
    JOIN profiles ON profiles.id = secret_boxes.user_id
    WHERE opened_at IS NOT NULL
    ORDER BY opened_at DESC LIMIT 10
```

### Spotlight Board
```
Client GET /api/kudos/spotlight
  → SELECT recipient_id, profiles.full_name, profiles.avatar_url, COUNT(*) as kudo_count
    FROM kudo_recipients JOIN profiles ON profiles.id = recipient_id
    GROUP BY recipient_id, profiles.full_name, profiles.avatar_url
    ORDER BY kudo_count DESC
```

## Views

| View | Purpose | Used By |
|------|---------|---------|
| `kudo_stats` | Per-user aggregated stats (sent, received, hearts, boxes) | Right sidebar stats panel |
| `kudo_with_details` | Denormalized kudo with sender, recipients, hashtags, like count | Feed, highlight carousel |
