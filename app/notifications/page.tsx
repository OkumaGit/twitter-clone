"use client";

export default function ProfileEditModal() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <main className="mx-auto w-full max-w-2xl">
        <section className="mb-6 rounded-lg bg-white p-4 shadow-sm">
          <div className="flex w-full max-w-2xl justify-between">
            <h2 id="latest-tweets" className="mb-4 text-xl font-bold">
              Notifications
            </h2>
          </div>
        </section>

        <section className="mb-6 rounded-lg bg-white p-4 shadow-sm">
          {/* <ProfileAvatar showName={true} name={user.username} />
          <p>posts: {tweets.length}</p> */}
        </section>
      </main>
    </div>
  );
}
