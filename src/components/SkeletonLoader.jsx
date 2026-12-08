const SkeletonLoader = ({ type = 'card', count = 1, className = '' }) => {
  const skeletons = Array.from({ length: count }, (_, i) => i)

  const CardSkeleton = () => (
    <div className={`bg-white rounded-2xl p-5 md:p-6 border border-[#E8E3DA] ${className}`}>
      <div className="animate-pulse">
        <div className="w-full aspect-[4/3] bg-[#EAE5DC] rounded-xl mb-4" />
        <div className="h-5 bg-[#EAE5DC] rounded w-3/4 mb-3" />
        <div className="space-y-2 mb-4">
          <div className="h-3.5 bg-[#F3EFE8] rounded w-full" />
          <div className="h-3.5 bg-[#F3EFE8] rounded w-5/6" />
        </div>
        <div className="h-9 bg-[#EAE5DC] rounded-xl w-32" />
      </div>
    </div>
  )

  const TextSkeleton = () => (
    <div className={`animate-pulse space-y-3 ${className}`}>
      <div className="h-4 bg-[#EAE5DC] rounded w-full" />
      <div className="h-4 bg-[#EAE5DC] rounded w-11/12" />
      <div className="h-4 bg-[#EAE5DC] rounded w-10/12" />
      <div className="h-4 bg-[#EAE5DC] rounded w-9/12" />
    </div>
  )

  const HeaderSkeleton = () => (
    <div className={`animate-pulse text-center ${className}`}>
      <div className="h-10 md:h-12 bg-[#EAE5DC] rounded-xl w-3/4 mx-auto mb-4" />
      <div className="w-20 h-1 bg-[#E8E3DA] mx-auto mb-4 rounded-full" />
      <div className="h-5 bg-[#F3EFE8] rounded w-2/3 mx-auto" />
    </div>
  )

  const BlogCardSkeleton = () => (
    <div className={`bg-white rounded-2xl overflow-hidden border border-[#E8E3DA] ${className}`}>
      <div className="animate-pulse">
        <div className="w-full aspect-[4/3] bg-[#EAE5DC]" />
        <div className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-5 bg-[#EAE5DC] rounded-full w-20" />
            <div className="h-4 bg-[#F3EFE8] rounded w-24" />
          </div>
          <div className="h-6 bg-[#EAE5DC] rounded w-full mb-3" />
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-[#F3EFE8] rounded w-full" />
            <div className="h-4 bg-[#F3EFE8] rounded w-5/6" />
          </div>
          <div className="h-5 bg-[#EAE5DC] rounded w-24" />
        </div>
      </div>
    </div>
  )

  const SimpleSkeleton = () => (
    <div className={`animate-pulse ${className}`}>
      <div className="h-4 bg-[#EAE5DC] rounded w-full" />
    </div>
  )

  const GallerySkeleton = () => (
    <div className={`animate-pulse ${className}`}>
      <div className="w-full h-72 md:h-96 bg-[#EAE5DC] rounded-2xl" />
    </div>
  )

  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return <CardSkeleton />
      case 'text':
        return <TextSkeleton />
      case 'header':
        return <HeaderSkeleton />
      case 'blog':
        return <BlogCardSkeleton />
      case 'simple':
        return <SimpleSkeleton />
      case 'gallery':
        return <GallerySkeleton />
      default:
        return <CardSkeleton />
    }
  }

  return (
    <>
      {skeletons.map((_, index) => (
        <div key={index}>{renderSkeleton()}</div>
      ))}
    </>
  )
}

export default SkeletonLoader
