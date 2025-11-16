import { createAdminClient } from "@/utils/supabase/admin";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const adminClient = createAdminClient();

    // 使用 Auth Admin API 获取所有用户
    const { data: authUsers, error: authError } = await adminClient.auth.admin.listUsers({
      perPage: 1000
    });

    if (authError) {
      console.error("通过Auth API获取用户列表失败:", authError);
      return NextResponse.json(
        { error: "获取用户列表失败" },
        { status: 500 }
      );
    }

    const formattedUsers = authUsers?.users?.map(user => ({
      id: user.id,
      email: user.email ?? "",
      created_at: user.created_at || ""
    })) ?? [];

    const { data: admins, error: adminsError } = await adminClient
      .from('admin_users')
      .select('user_id');

    if (adminsError) {
      console.error("获取管理员列表失败:", adminsError);
      return NextResponse.json(
        { error: "获取管理员列表失败" },
        { status: 500 }
      );
    }

    const adminIds = admins.map(admin => admin.user_id);
    const usersWithAdminStatus = formattedUsers.map(user => ({
      ...user,
      isAdmin: adminIds.includes(user.id)
    }));

    return NextResponse.json({ users: usersWithAdminStatus });
  } catch (error) {
    console.error("获取用户列表时出错:", error);
    return NextResponse.json(
      { error: "服务器内部错误" },
      { status: 500 }
    );
  }
}
