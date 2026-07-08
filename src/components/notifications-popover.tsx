"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from '@/components/ui/badge'
import { Archive, BellIcon, MessageSquareDot, MoreVertical, Plus, Trash2 } from "lucide-react";
import { useNotifications } from "@/hooks/use-notifications";
import { Notification } from "@/models/notification";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "./ui/item";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "./ui/popover";
import { Separator } from "./ui/separator";

type NotificationPopoverProps = {
  notifications: Notification[];
}

export function NotificationsPopover({
  notifications: initial,
}: NotificationPopoverProps) {
  const { read, unreadCount, notifications, markAsUnread, archive } = useNotifications({ notifications: initial });
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Apri notifiche"
        >
          <BellIcon />
          {notifications.length > 0 &&
            <Badge className="absolute -top-2 -right-1 p-1 size-5 rounded-full">{notifications.length}</Badge>
          }
        </Button>
      </PopoverTrigger>
      <PopoverContent side="right" className="w-80 my-6 gap-2">
        <PopoverTitle className="flex items-center justify-between">
          Notifiche {unreadCount > 0 && <Badge> {unreadCount} non lette</Badge>}
        </PopoverTitle>
        <Separator />
        <ItemGroup>
          {notifications.map(({ id, avatar, icon, fallback, title, description, time, readAt }) => {
            const Icon = icon;
            return <Item size="xs" className="w-full p-2 hover:bg-muted/80 group" key={id} onClick={() => read(id)}>
              <ItemMedia variant={!!icon ? "icon" : "default"}>
                {!icon && <Avatar>
                  <AvatarImage src={avatar} className="grayscale" />
                  <AvatarFallback>{fallback}</AvatarFallback>
                </Avatar>}
                {Icon && <Icon />}
              </ItemMedia>
              <ItemContent className="gap-0">
                <ItemTitle className="text-xs">{title}</ItemTitle>
                <ItemDescription className="text-xs">{description}{description && ' - '}{time}</ItemDescription>
              </ItemContent>
              <ItemActions>
                {!readAt && <div className="size-3 rounded-full bg-primary"></div>}
                {readAt &&
                  <div className="hidden group-hover:flex gap-1 items-center">
                    <Button
                      onClick={() => markAsUnread(id)}
                      size="icon-xs"
                      variant="ghost"
                      className="hover:text-primary hover:border hover:border-border">
                      <MessageSquareDot />
                    </Button>
                    <Button
                      onClick={() => archive(id)}
                      size="icon-xs"
                      variant="ghost"
                      className="hover:text-amber-500 hover:border hover:border-border">
                      <Archive />
                    </Button>
                  </div>
                }
              </ItemActions>
            </Item>
          })}
        </ItemGroup>
        <Separator />
        <Button variant={"ghost"} className="justify-center text-sm text-muted-foreground hover:text-primary hover:bg-primary-foreground">
          Visualizza tutte le notifiche
        </Button >
      </PopoverContent>
    </Popover >
  );
}
