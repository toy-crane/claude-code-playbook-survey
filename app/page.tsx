import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-muted/40 px-6 py-16">
      <div className="flex w-full max-w-lg flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <Badge variant="outline">preset: b5rR41Mtnc</Badge>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            shadcn 테마 미리보기
          </h1>
          <p className="text-sm text-muted-foreground">
            아래 컴포넌트로 새로 적용된 컬러와 폰트를 확인하세요.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>팀 초대</CardTitle>
            <CardDescription>이메일을 입력해 새 멤버를 초대합니다.</CardDescription>
            <CardAction>
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="사용자 아바타" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Input type="email" placeholder="teammate@example.com" />
            <div className="flex flex-wrap gap-2">
              <Badge>기본</Badge>
              <Badge variant="secondary">보조</Badge>
              <Badge variant="destructive">위험</Badge>
              <Badge variant="outline">외곽선</Badge>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button variant="outline">취소</Button>
            <Button>초대 보내기</Button>
          </CardFooter>
        </Card>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button size="sm">Default</Button>
          <Button size="sm" variant="secondary">
            Secondary
          </Button>
          <Button size="sm" variant="outline">
            Outline
          </Button>
          <Button size="sm" variant="ghost">
            Ghost
          </Button>
          <Button size="sm" variant="destructive">
            Destructive
          </Button>
          <Button size="sm" variant="link">
            Link
          </Button>
        </div>
      </div>
    </div>
  );
}
